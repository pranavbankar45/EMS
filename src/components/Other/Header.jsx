const Header = () => {
  return (
    <header className="w-screen bg-black p-2">
      <div className="flex w-full justify-around items-center ">
        
        <h1 className="text-white text-2xl leading-tight">
          Hello <br />
          <span className="text-emerald-400 text-3xl">Pranav</span>
        </h1>

        <button className="bg-green-500 px-2 py-1 text-black rounded-lg">
          Log Out
        </button>

      </div>
    </header>
  )
}
 
export default Header
