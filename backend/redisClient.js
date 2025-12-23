// For development, use in-memory store instead of Redis
class InMemoryRedis {
  constructor() {
    this.store = new Map();
  }

  async set(key, value, options = {}) {
    if (options.NX && this.store.has(key)) {
      return null;
    }
    this.store.set(key, { value, expires: options.EX ? Date.now() + options.EX * 1000 : null });
    return 'OK';
  }

  async del(key) {
    return this.store.delete(key) ? 1 : 0;
  }

  async get(key) {
    const item = this.store.get(key);
    if (item && item.expires && Date.now() > item.expires) {
      this.store.delete(key);
      return null;
    }
    return item ? item.value : null;
  }
}

const client = new InMemoryRedis();
console.log("✅ In-memory Redis client ready");

module.exports = client;
