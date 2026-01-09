export const MovieCard = (props) => {
  console.log(props);
  const { currElem, index } = props;
  const { image, name, rating, summary, genre } = currElem;

  return (

    <li className="p-6" key={index}>
      <div className="flex items-center justify-center  max-w-full  h-auto">
        <img className="h-5/6 w-64" src={image} alt="" />
      </div>
      <h2 className="font-serif text-4xl  ">{name}</h2>
      <div className="grid grid-cols-2 pt-5">
        <div>
          <h1 className={`text-3xl font-mono w-fit p-2 ${ rating >9 ? "bg-emerald-700" : "bg-amber-300"} `} >Rating</h1>
          

          <h2 className="text-2xl pt-0.5 font-sans">{rating}</h2>
        </div>
        <div>
          <h1 className="text-3xl font-mono">Summary</h1>
          <h2 className="text-2xl pt-0.5 font-sans">{summary}</h2>
        </div>
        <div>
          <h1 className="text-3xl font-mono">Genre</h1>
          <h2 className="text-2xl pt-0.5 font-sans">{genre}</h2>
        </div>

      </div>
      <div className="text-2xl pt-4 font-sans">
        {rating > 9 ? "A very nice movie to watch" : "Not a very good movie"}
      </div>
      <div className="mt-6">
        <button className={`border-2 text-2xl p-2.5 hover:text-3xl hover:p-3.5  rounded-xl hover:border-double hover:border-4  font-semibold ${currElem.age < 18 ? "bg-red-500" : "bg-emerald-600"} `}>{currElem.age < 18 ? "Not available" : "Watch now"}</button>
      </div>
    </li>
  )
}