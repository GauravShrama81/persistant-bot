import { useState, useCallback, useRef } from 'react';
import {
  ROLES, ROLE_CONFIG, SKILL_CLUSTERS, INITIAL_SUGGESTIONS,
  MOCK_CONVERSATIONS, QUICK_REPLIES, AI_RESPONSES, LMS_CONTEXTS
} from '../data/kaiData';
import { LMS_CONTEXT_DATA } from '../data/lmsContext';

const DEFAULT_ROLE = ROLES.HIGHER_ED_STUDENT;

export function useKAI() {
  const [isOpen, setIsOpen] = useState(true);
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeRole, setActiveRole] = useState(DEFAULT_ROLE);
  const [activeCluster, setActiveCluster] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [showThinking, setShowThinking] = useState({});
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [historyView, setHistoryView] = useState(false);

  // Conversation history per role
  const [conversations, setConversations] = useState(() => {
    const init = {};
    Object.values(ROLES).forEach(role => {
      init[role] = [...(MOCK_CONVERSATIONS[role]?.history || [])];
    });
    return init;
  });

  const messagesEndRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  const currentConversation = conversations[activeRole] || [];
  const currentRole = ROLE_CONFIG[activeRole];
  const currentContext = LMS_CONTEXTS[activeRole];
  const currentSuggestions = INITIAL_SUGGESTIONS[activeRole];
  const currentClusters = SKILL_CLUSTERS[activeRole];
  const currentQuickReplies = QUICK_REPLIES[activeRole];

  const togglePanel = useCallback(() => {
    if (!isOpen) {
      setIsOpen(true);
      setIsExpanded(true);
    } else {
      setIsExpanded(prev => !prev);
    }
  }, [isOpen]);

  const closePanel = useCallback(() => {
    setIsOpen(false);
    setIsExpanded(false);
  }, []);

  const openPanel = useCallback(() => {
    setIsOpen(true);
    setIsExpanded(true);
  }, []);

  const switchRole = useCallback((role) => {
    setActiveRole(role);
    setActiveCluster(null);
    setActiveQuiz(null);
    setQuizAnswers({});
    setHistoryView(false);
  }, []);

  const toggleThinking = useCallback((msgId) => {
    setShowThinking(prev => ({ ...prev, [msgId]: !prev[msgId] }));
  }, []);

  const sendMessage = useCallback(async (message) => {
    if (!message.trim()) return;

    const userMsg = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConversations(prev => ({
      ...prev,
      [activeRole]: [...(prev[activeRole] || []), userMsg]
    }));
    setInputValue('');
    setIsTyping(true);
    scrollToBottom();

    try {
      // Call the real backend API
      const API_URL = process.env.REACT_APP_BACKEND_URL;
      
      // Build the conversation history for the API
      const conversationHistory = [
        ...(conversations[activeRole] || []).map(msg => ({
          role: msg.role === 'assistant' ? 'assistant' : 'user',
          content: msg.content
        })),
        { role: 'user', content: message }
      ];

      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: conversationHistory,
          persona: activeRole,
          lms_context: LMS_CONTEXT_DATA[activeRole] || null
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      
      const aiResponse = {
        id: `msg_${Date.now()}`,
        role: 'assistant',
        content: data.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        thinking: data.thinking ? { visible: false, content: data.thinking } : null,
        suggestedReplies: data.suggested_replies || [],
        artifacts: data.artifacts || [],
        sources: [],
        actions: [],
      };

      setConversations(prev => ({
        ...prev,
        [activeRole]: [...(prev[activeRole] || []), aiResponse]
      }));
      setIsTyping(false);
      scrollToBottom();
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Fallback error message
      const errorResponse = {
        id: `msg_${Date.now()}`,
        role: 'assistant',
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        thinking: null,
        artifacts: [],
        sources: [],
        actions: [],
      };
      
      setConversations(prev => ({
        ...prev,
        [activeRole]: [...(prev[activeRole] || []), errorResponse]
      }));
      setIsTyping(false);
      scrollToBottom();
    }
  }, [activeRole, conversations, scrollToBottom]);

  const handleSuggestionClick = useCallback((suggestion) => {
    sendMessage(suggestion.label);
  }, [sendMessage]);

  const handleSkillClick = useCallback((skill) => {
    sendMessage(`Use ${skill.label}: ${skill.desc}`);
  }, [sendMessage]);

  const handleQuickReply = useCallback((reply) => {
    sendMessage(reply);
  }, [sendMessage]);

  const handleActionClick = useCallback((action) => {
    sendMessage(`${action.label}`);
  }, [sendMessage]);

  const answerQuiz = useCallback((questionIdx, answerIdx) => {
    setQuizAnswers(prev => ({ ...prev, [questionIdx]: answerIdx }));
  }, []);

  const clearConversation = useCallback(() => {
    setConversations(prev => ({ ...prev, [activeRole]: [] }));
  }, [activeRole]);

  return {
    // State
    isOpen, isExpanded, activeRole, activeCluster, isTyping,
    inputValue, showThinking, activeQuiz, quizAnswers, historyView,
    // Computed
    currentConversation, currentRole, currentContext, currentSuggestions,
    currentClusters, currentQuickReplies,
    // Refs
    messagesEndRef,
    // Actions
    setIsOpen, setIsExpanded, setActiveCluster, setInputValue,
    setHistoryView,
    togglePanel, closePanel, openPanel,
    switchRole, toggleThinking,
    sendMessage, handleSuggestionClick, handleSkillClick,
    handleQuickReply, handleActionClick,
    answerQuiz, clearConversation,
  };
}
