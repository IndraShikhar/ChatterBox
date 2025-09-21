import Button from "./Button";
import Input from "./Input";

function Signup() {
    return (
        <div className="w-1/2 xl:w-1/3 flex flex-col items-center gap-8 justify-center px-10">
            <div className="text-center flex flex-col gap-2 ">
                <h1 className="text-2xl lg:text-4xl md:text-3xl font-bold ">
                    Create an Account
                </h1>
                <p>Join the conversation today!</p>
            </div>
            <div className="bg-bg w-full px-10 py-8 rounded-xl shadow-xl border-2 border-bg-light">
                <form action="#" className="flex flex-col gap-4">
                    <Input
                        type="text"
                        label={"Email address"}
                        placeholder={"you@example.com"}
                    />
                    <Input
                        type="password"
                        label={"Password"}
                        placeholder={"**********"}
                    />
                    <Input
                        type="password"
                        label={"Confirm Password"}
                        placeholder={"**********"}
                    />
                    <Button type="primary" className="w-full mt-2">
                        Sign Up
                    </Button>
                </form>
            </div>
            <p className="text-center">
                Already have an account?{" "}
                <a href="/auth" className="text-bg-light font-bold hover:text-bg-dark hover:underline">Login</a>
            </p>
        </div>
    );
}

export default Signup;