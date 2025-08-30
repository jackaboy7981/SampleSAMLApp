class User {
    constructor(username, email, passwordHash, referenceId = "", createdOn = "", isActive = false) {
        this.username = username;
        this.email = email;
        this.passwordHash = passwordHash;
        this.referenceId = referenceId;
        this.createdOn = createdOn;
        this.isActive = isActive;
    }
}

module.exports = User;