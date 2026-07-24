//Components
import Main from "@/components/Main";

export default function Home() {
  return (
    <div className="flex flex-col gap-10 border h-screen justify-center items-center">
      <h1 className="font-semibold text-5xl">Jogo da Velha</h1>
      <Main />
    </div>
  );
}
