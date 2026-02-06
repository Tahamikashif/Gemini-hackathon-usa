// For browser environments, we'll use localStorage as fallback
// For server environments, we'll use fs if available

let conversationsStore: any[] = [];

// Load all conversations
export async function loadConversations(): Promise<any[]> {
  if (typeof window !== 'undefined') {
    // Browser environment - use localStorage
    const stored = localStorage.getItem('conversations');
    conversationsStore = stored ? JSON.parse(stored) : [];
  } else {
    // Server environment - for now, use in-memory storage
    // In a real application, you would use a database or file system
    if (!conversationsStore) {
      conversationsStore = [];
    }
  }
  return conversationsStore;
}

// Save conversations
export async function saveConversations(conversations: any[]): Promise<void> {
  conversationsStore = conversations;

  if (typeof window !== 'undefined') {
    // Browser environment - use localStorage
    localStorage.setItem('conversations', JSON.stringify(conversations));
  }
  // In server environment, we keep it in memory for this implementation
}

// Add a new conversation
export async function addConversation(conversation: any): Promise<void> {
  const conversations = await loadConversations();
  // Add the new conversation at the beginning of the array
  conversations.unshift({
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...conversation
  });
  await saveConversations(conversations);
}

// Update an existing conversation
export async function updateConversation(id: string, updatedConversation: any): Promise<void> {
  const conversations = await loadConversations();
  const index = conversations.findIndex(conv => conv.id === id);

  if (index !== -1) {
    conversations[index] = {
      ...conversations[index],
      ...updatedConversation,
      updatedAt: new Date().toISOString()
    };
    await saveConversations(conversations);
  }
}

// Delete a conversation
export async function deleteConversation(id: string): Promise<void> {
  const conversations = await loadConversations();
  const filteredConversations = conversations.filter(conv => conv.id !== id);
  await saveConversations(filteredConversations);
}

// Clear all conversations
export async function clearAllConversations(): Promise<void> {
  await saveConversations([]);
}