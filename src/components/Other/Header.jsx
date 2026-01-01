const Header = () => {
  return (
    <header className="w-full px-6 py-4 bg-black border-b  border-gray-700">
      <div className="flex justify-between  items-end">
        
        <h1 className="text-white text-2xl leading-tight">
          Hello <br />
          <span className="text-emerald-400 text-3xl">Pranav</span>
        </h1>

        <button className="bg-orange-600 text-white px-4 py-4 rounded-md">
          Log Out
        </button>

      </div>
    </header>
  )
}
 
export default Header
