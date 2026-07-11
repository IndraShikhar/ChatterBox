class Email {
    to: string;
    firstName: string;
    // url: string;
    from: string;
    constructor(user: any) {
        this.to = user.email;
        this.firstName = user.username;
        // this.url = url;
        this.from = `Chatter_Box`;
    }

    async sendOnboardingEmail(url: string) {
        console.log(this.to, this.firstName, url, this.from);
    }
}

export default Email;