import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Product Manager
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Full-stack CRUD application with authentication
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Built with Next.js, Node.js, Express, and MongoDB
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <Link
            href="/login"
            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="w-full flex justify-center py-3 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Create Account
          </Link>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Features</h2>
          <ul className="space-y-2 text-sm text-gray-600 text-left">
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>JWT-based authentication</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Complete CRUD operations for products</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Rate limiting on API endpoints</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Node.js clustering for scalability</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Protected routes with auth guards</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
