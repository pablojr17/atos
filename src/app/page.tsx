import Image from "next/image";
import heroImg from '@/assets/hero.svg'

export default function Home() {
  return (
    
      <main className="flex items-center flex-col justify-center min-h-[calc(100vh-80px)]">   
          <h2 className="font-medium text-2xl  text-blue-600 mb-2">Gerencie sua Igreja</h2>
          <h1 className="font-bold text-3xl mb-8 md:text-4xl">Gestão de membros e financeiro</h1>
          <Image
            src={heroImg}
            alt="Imagem hero do dev controle"
            width={600}
            className="max-w-sm md:max-w-x1"
            />
      </main>
  
  )
}
