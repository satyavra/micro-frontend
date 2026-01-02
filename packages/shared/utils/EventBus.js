class EventBus {
  constructor() {
    this.events = {};
  }

  // Subscribe to an event
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
    
    // Return unsubscribe function
    return () => {
      this.events[event] = this.events[event].filter(cb => cb !== callback);
    };
  }

  // Emit an event
  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in event handler for ${event}:`, error);
        }
      });
    }
  }

  // Remove all listeners for an event
  off(event) {
    delete this.events[event];
  }

  // Remove all listeners
  clear() {
    this.events = {};
  }

  // Get number of listeners for an event
  listenerCount(event) {
    return this.events[event] ? this.events[event].length : 0;
  }
}

// Create singleton instance
const eventBus = new EventBus();

// Export both class and instance
export { EventBus };
export default eventBus;
