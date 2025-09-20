import { useActionState, useState } from "react";
import { AuthAPI } from "../api";

export default function Login({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(_: null) {
    await AuthAPI.login(email, password);

    onSuccess();
    return null; // returning null since we don’t need a computed state
  }

  const [_, runLogin, pending] = useActionState(handleLogin, null);

  return (
    <form
      action={runLogin}
      className="max-w-md mx-auto  bg-white rounded-2xl shadow-lg border p-5 flex flex-col justify-center items-start gap-4 "
    >
      <h2 className="text-2xl font-bold text-gray-800 text-center">Login</h2>

      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          // type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          type="password"
          className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg shadow transition font-medium"
        disabled={pending}
      >
        {pending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
