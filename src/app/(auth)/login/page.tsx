import { SignInButton, SignUpButton } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <div>
        <h1>Fazendo Login</h1>
        <SignInButton />
        <SignUpButton>
              <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                  Sign Up
                </button>
        </SignUpButton>
    </div>
  )
}
