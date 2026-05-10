import { useState, useEffect } from "react";
import { API_URL, TITLE_URL, BASE_URL, CHATBOT_API_KEY } from "../config/constants";

export function useChat() {
  const [loading, setLoading] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);

  // 1. Load conversations from DB on startup
  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const response = await fetch(`${BASE_URL}/conversations`, {
          headers: { "X-API-Key": CHATBOT_API_KEY }
        });
        const data = await response.json();
        
        if (Array.isArray(data) && data.length > 0) {
          setConversations(data);
          setActiveConversationId(data[0].id);
        } else {
          // If no history, create a default first chat
          createConversation();
        }
      } catch (error) {
        console.error("Error fetching history:", error);
        createConversation();
      }
    };

    fetchConversations();
  }, []);

  const activeConversation = conversations.find(
    (conv) => conv.id === activeConversationId
  );

  const updateTitle = async (message, conversationId) => {
    try {
      const response = await fetch(TITLE_URL, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "X-API-Key": CHATBOT_API_KEY
        },
        body: JSON.stringify({ message, conversation_id: conversationId }),
      });
      const data = await response.json();
      if (data.title) {
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === conversationId ? { ...conv, title: data.title } : conv
          )
        );
      }
    } catch (error) {
      console.error("Error generating title:", error);
    }
  };

  const sendMessage = async (message) => {
    if (!message.trim() || loading) return;

    const isFirstMessage = activeConversation?.messages.filter(m => m.role === "user").length === 0;
    if (isFirstMessage) {
        updateTitle(message, activeConversationId);
    }

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
    };

    // Add user message locally
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversationId
          ? {
              ...conv,
              messages: [...conv.messages, userMessage],
            }
          : conv
      )
    );

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": CHATBOT_API_KEY
        },
        body: JSON.stringify({ 
            message,
            conversation_id: activeConversationId 
        }),
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let aiFullContent = "";

      // Create an initial empty AI message
      const aiInitialMessage = {
        id: crypto.randomUUID(),
        role: "ai",
        content: "",
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversationId
            ? {
                ...conv,
                messages: [...conv.messages, aiInitialMessage],
              }
            : conv
        )
      );

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          const trimmedLine = line.trim();
          if (!trimmedLine || !trimmedLine.startsWith("data: ")) continue;
          
          const data = trimmedLine.slice(6);
          if (data === "[DONE]") break;

          try {
            const parsed = JSON.parse(data);
            if (parsed.chunk) {
              aiFullContent += parsed.chunk;
              
              setConversations((prev) =>
                prev.map((conv) =>
                  conv.id === activeConversationId
                    ? {
                        ...conv,
                        messages: conv.messages.map((m, index) => 
                          index === conv.messages.length - 1 ? { ...m, content: aiFullContent } : m
                        ),
                      }
                    : conv
                )
              );
            }
          } catch (e) {
            console.error("Error parsing stream:", e);
          }
        }
      }
    } catch (error) {
      console.error("Chat Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const createConversation = () => {
    const newConversation = {
      id: crypto.randomUUID(),
      title: "New Chat",
      messages: [],
    };

    setConversations((prev) => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
  };

  const deleteConversation = async (id) => {
    try {
      await fetch(`${BASE_URL}/conversation/${id}`, {
        method: "DELETE",
        headers: { "X-API-Key": CHATBOT_API_KEY }
      });

      setConversations((prev) => {
        const updated = prev.filter((c) => c.id !== id);
        if (id === activeConversationId) {
          if (updated.length > 0) {
            setActiveConversationId(updated[0].id);
          } else {
            setActiveConversationId(null);
          }
        }
        return updated;
      });
    } catch (error) {
      console.error("Error deleting conversation:", error);
    }
  };

  return {
    conversations,
    activeConversation,
    activeConversationId,
    setActiveConversationId,
    loading,
    sendMessage,
    createConversation,
    deleteConversation,
  };
}