class ApiClient {
  constructor(request) {
    this.request = request;
    this.baseURL = 'https://gorest.co.in/public/v2';
    // Using the token from GoREST documentation
    this.token = 'b306ab0c706405e9794def32186a23ffe20e346e7654465fbb7701fbf98a3543';
  }

  async createContext() {
    return await this.request.newContext({
      extraHTTPHeaders: {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json'
      }
    });
  }

  async createUser(context, userData) {
    return await context.post(`${this.baseURL}/users`, { data: userData });
  }

  async getUser(context, userId) {
    return await context.get(`${this.baseURL}/users/${userId}`);
  }

  async updateUser(context, userId, userData) {
    return await context.patch(`${this.baseURL}/users/${userId}`, { data: userData });
  }

  async deleteUser(context, userId) {
    return await context.delete(`${this.baseURL}/users/${userId}`);
  }

  // Posts methods
  async createPost(context, userId, postData) {
    return await context.post(`${this.baseURL}/users/${userId}/posts`, { data: postData });
  }

  async getUserPosts(context, userId) {
    return await context.get(`${this.baseURL}/users/${userId}/posts`);
  }

  // Comments methods
  async createComment(context, postId, commentData) {
    return await context.post(`${this.baseURL}/posts/${postId}/comments`, { data: commentData });
  }

  async getPostComments(context, postId) {
    return await context.get(`${this.baseURL}/posts/${postId}/comments`);
  }

  // Todos methods
  async createTodo(context, userId, todoData) {
    return await context.post(`${this.baseURL}/users/${userId}/todos`, { data: todoData });
  }

  async getUserTodos(context, userId) {
    return await context.get(`${this.baseURL}/users/${userId}/todos`);
  }

  // Pagination support
  async getUsers(context, page = 1, perPage = 20) {
    return await context.get(`${this.baseURL}/users?page=${page}&per_page=${perPage}`);
  }

  generateUserData() {
    return {
      name: 'Tenali Ramakrishna',
      gender: 'male',
      email: `tenali.ramakrishna${Date.now()}@15ce.com`,
      status: 'active'
    };
  }

  generateUpdateData() {
    return {
      name: 'Allasani Peddana',
      email: `allasani.peddana${Date.now()}@15ce.com`,
      status: 'active'
    };
  }

  generatePostData() {
    return {
      title: `Test Post ${Date.now()}`,
      body: 'This is a test post created via API automation.'
    };
  }

  generateCommentData() {
    return {
      name: `Test Commenter ${Date.now()}`,
      email: `commenter${Date.now()}@example.com`,
      body: 'This is a test comment created via API automation.'
    };
  }

  generateTodoData() {
    return {
      title: `Test Todo ${Date.now()}`,
      status: 'pending'
    };
  }
}

module.exports = { ApiClient };