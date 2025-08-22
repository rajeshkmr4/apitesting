class UsersPage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.selectors = {
      userCard: '.user-card',
      userName: '.user-name',
      userEmail: '.user-email',
      userStatus: '.user-status',
      editBtn: '.edit-user',
      deleteBtn: '.delete-user',
      createUserForm: '#create-user-form',
      nameInput: 'input[name="name"]',
      emailInput: 'input[name="email"]',
      genderSelect: 'select[name="gender"]',
      statusSelect: 'select[name="status"]',
      submitBtn: 'button[type="submit"]'
    };
  }

  async getUserByEmail(email) {
    return await this.page.locator(`${this.selectors.userCard}:has-text("${email}")`);
  }

  async getUserName(userCard) {
    return await userCard.locator(this.selectors.userName).textContent();
  }

  async getUserStatus(userCard) {
    return await userCard.locator(this.selectors.userStatus).textContent();
  }

  async editUser(userCard) {
    await userCard.locator(this.selectors.editBtn).click();
  }

  async fillUserForm(userData) {
    await this.page.fill(this.selectors.nameInput, userData.name);
    await this.page.fill(this.selectors.emailInput, userData.email);
    await this.page.selectOption(this.selectors.genderSelect, userData.gender);
    await this.page.selectOption(this.selectors.statusSelect, userData.status);
  }

  async submitForm() {
    await this.page.click(this.selectors.submitBtn);
  }
}

module.exports = { UsersPage };