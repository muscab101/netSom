import React from 'react'
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'

const page = () => {
  return (
    <div>
        <ClerkProvider>
        <SignedOut>
            <SignInButton>
                <button>Sign In</button>
            </SignInButton>
            <SignUpButton>
                <button>Sign Up</button>
            </SignUpButton>
                

        </SignedOut>
        <SignedIn>
            <UserButton />
        </SignedIn>
    </ClerkProvider>    

      
    </div>
  )
}

export default page
