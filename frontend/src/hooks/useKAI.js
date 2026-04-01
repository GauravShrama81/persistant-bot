import { useState, useCallback, useRef } from 'react';
import {
  ROLES, ROLE_CONFIG, SKILL_CLUSTERS, INITIAL_SUGGESTIONS,
  MOCK_CONVERSATIONS, QUICK_REPLIES, AI_RESPONSES, LMS_CONTEXTS
} from '../data/kaiData';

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

  const generateAIResponse = useCallback((userMessage) => {
    const lowerMsg = userMessage.toLowerCase();
    let responseContent = '';
    let artifacts = [];
    let actions = [];
    let sources = [];
    let thinkingContent = '';

    // Determine response based on keywords
    if (lowerMsg.includes('flashcard') || lowerMsg.includes('flash card')) {
      const key = activeRole === ROLES.K12_STUDENT ? 'flashcards_k12' : 'flashcards';
      responseContent = 'Here are your flashcards! Click any card to flip it and reveal the answer.';
      artifacts = [AI_RESPONSES[key]];
      thinkingContent = 'Skill: Flashcard Forge\nSource: Current module content\nMethod: Extracting key terms and definitions';
    } else if (lowerMsg.includes('quiz') || lowerMsg.includes('test me') || lowerMsg.includes('practice')) {
      const key = activeRole === ROLES.K12_STUDENT ? 'quiz_k12' : 'quiz';
      responseContent = "Let's see how you're doing! Take this practice quiz based on the current module.";
      artifacts = [AI_RESPONSES[key]];
      thinkingContent = 'Skill: Quiz Me\nCalibrated to: Module 3 content, Bloom\'s Taxonomy Level 2-3\nQuestion types: Application, Analysis';
    } else if (lowerMsg.includes('rubric')) {
      responseContent = 'Here is a scoring rubric for the Algorithmic Fairness essay, aligned to your assignment requirements.';
      artifacts = [AI_RESPONSES['rubric']];
      thinkingContent = 'Skill: Rubric Builder\nAligned to: Assignment description, course learning outcomes\nCriteria: Based on academic writing standards';
    } else if (lowerMsg.includes('lesson variant') || lowerMsg.includes('variant')) {
      responseContent = "I've created 3 lesson variants for Chapter 4 tailored to different learner profiles in your class.";
      artifacts = [AI_RESPONSES['lesson_variants']];
      thinkingContent = 'Skill: Lesson Variant Generator\nBased on: Reading levels, learning styles in class\nRequires: Teacher review before activation';
    } else if (lowerMsg.includes('explain') || lowerMsg.includes('what is') || lowerMsg.includes('tell me')) {
      if (activeRole === ROLES.K12_STUDENT) {
        responseContent = 'Great question! Here\'s a simple way to understand it — no confusing words, I promise! 😊';
        thinkingContent = 'Grade 7 explanation\nUsing analogies and simple language\nGrounded in lesson content';
      } else {
        responseContent = 'Let me explain this clearly using your course materials as context.';
        thinkingContent = 'Skill: Explain This (Standard mode)\nSource: Module 3 course readings\nApproach: Conceptual explanation with examples';
        sources = [{ label: 'Module 3 Reading Material', page: 'pp. 12-24' }];
      }
    } else if (lowerMsg.includes('at-risk') || lowerMsg.includes('at risk') || lowerMsg.includes('struggling')) {
      responseContent = "Here's a summary of students showing risk signals based on activity, scores, and engagement data.";
      thinkingContent = 'Skill: At-Risk Radar\nSignals: Activity (7 days), Score trends, Submission history\nRanked by severity';
    } else if (lowerMsg.includes('nudge') || lowerMsg.includes('message') || lowerMsg.includes('draft')) {
      responseContent = "I've drafted a message you can review and personalize before sending.";
      thinkingContent = 'Skill: Nudge Composer\nTone: Warm & encouraging\nAge-appropriate: Yes\nPersonalized to: Student progress data';
    } else if (lowerMsg.includes('progress') || lowerMsg.includes('how am i doing')) {
      responseContent = "Here's your current progress snapshot for CS 401, Module 3.";
      thinkingContent = 'Skill: Progress Pulse\nData: Completion %, scores, upcoming deadlines\nRefreshed: 5 min ago';
    } else {
      responseContent = "I understand! Let me help you with that. I'm analyzing your current context in the LMS to give you the most relevant response.";
      thinkingContent = 'Analyzing context: Current page, user role, recent activity\nSelecting appropriate skill...';
    }

    return {
      id: `msg_${Date.now()}`,
      role: 'assistant',
      content: responseContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      thinking: { visible: false, content: thinkingContent },
      artifacts,
      sources,
      actions,
    };
  }, [activeRole]);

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
          persona: activeRole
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
        thinking: null,
        artifacts: [],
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
