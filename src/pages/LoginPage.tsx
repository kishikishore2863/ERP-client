import { useState } from "react"
import type { FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
	event.preventDefault()
	setSubmitted(false)

	if (!email.trim() || !password.trim()) {
	  setError("Please enter your email and password.")
	  return
	}

	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
	if (!emailPattern.test(email.trim())) {
	  setError("Please enter a valid email address.")
	  return
	}

	setError("")
	setSubmitted(true)
  }

  return (
	<main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-muted/40 px-4 py-8">
	  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.04),_transparent_35%)] dark:bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_35%)]" />

	  <div className="relative z-10 w-full max-w-sm">
		<div className="mb-6 text-center">
		  <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground uppercase">ERP Client</p>
		  <h1 className="mt-2 text-3xl font-semibold tracking-tight">Welcome back</h1>
		  <p className="mt-2 text-sm text-muted-foreground">
			Sign in to continue to your dashboard.
		  </p>
		</div>

		<Card className="border-border/60 bg-card/90 shadow-xl shadow-black/5 backdrop-blur">
		  <CardHeader className="space-y-1 pb-4">
			<CardTitle className="text-2xl">Sign in</CardTitle>
			<CardDescription>Use your work email and password to access your account.</CardDescription>
		  </CardHeader>

		  <CardContent>
			<form className="space-y-4" onSubmit={handleSubmit}>
			  <div className="space-y-2">
				<Label htmlFor="email">Email</Label>
				<Input
				  id="email"
				  type="email"
				  placeholder="name@company.com"
				  autoComplete="email"
				  value={email}
				  onChange={(event) => setEmail(event.target.value)}
				  aria-invalid={Boolean(error)}
				/>
			  </div>

			  <div className="space-y-2">
				<div className="flex items-center justify-between gap-4">
				  <Label htmlFor="password">Password</Label>
				  <a
					href="#"
					className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
				  >
					Forgot password?
				  </a>
				</div>
				<Input
				  id="password"
				  type="password"
				  placeholder="••••••••"
				  autoComplete="current-password"
				  value={password}
				  onChange={(event) => setPassword(event.target.value)}
				  aria-invalid={Boolean(error)}
				/>
			  </div>

			  <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-muted/30 px-3 py-2">
				<input
				  id="remember-me"
				  type="checkbox"
				  checked={rememberMe}
				  onChange={(event) => setRememberMe(event.target.checked)}
				  className="size-4 rounded border-border text-primary focus:ring-ring/30"
				/>
				<Label htmlFor="remember-me" className="cursor-pointer text-sm font-normal text-muted-foreground">
				  Remember me on this device
				</Label>
			  </div>

			  {error ? (
				<p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
				  {error}
				</p>
			  ) : null}

			  {submitted ? (
				<p className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700 dark:text-emerald-400">
				  Login details look good. Connect this form to your auth flow next.
				</p>
			  ) : null}

			  <Button className="h-10 w-full" type="submit">
				Sign in
			  </Button>

			  <div className="flex items-center gap-3 py-1">
				<Separator className="flex-1" />
				<span className="text-xs text-muted-foreground">or</span>
				<Separator className="flex-1" />
			  </div>

			  <Button className="h-10 w-full" variant="outline" type="button">
				Continue with SSO
			  </Button>
			</form>
		  </CardContent>
		</Card>

		<p className="mt-6 text-center text-sm text-muted-foreground">
		  Need an account?{' '}
		  <a href="#" className="font-medium text-foreground transition-colors hover:underline">
			Contact your admin
		  </a>
		</p>
	  </div>
	</main>
  )
}

export default LoginPage

