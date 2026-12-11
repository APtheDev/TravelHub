import Link from "next/dist/client/link"




export default function Home() {
  return (
    
      <main className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-gray-600 bg-gradient-to-tl from-gray-900 to-green-600 ">
        <h1 className="text-3xl md:text-5xl text-center font-bold font-[verdana] dark:text-white ">Welcome to TravelHub !</h1>
        <p className="text-lg text-center text-blue-500 dark:text-blue-200 mt-4 px-4 max-w-2xl">
          Planifier votre prochain Voyage avec des destinations de votre choix ainsi que des activités à faire sur place.
        </p>
    
          <Link href="/login" className = "bg-green-400 hover:bg-blue-300 text-white font-bold py-2 px-4 rounded mt-4 transition-colors duration-300 cursor-pointer">
            Se connecter
          </Link>
        
      </main>
    
  );
}
