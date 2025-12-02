function APP() {
const nestedArr = [
    ["html", "css", "javascript", "reactjs"],
    ["mongodb", "node.js", "express.js", "aws"]
  ];
  return(
  <div>
    {nestedArr.map((items)=>{
      
      return(
        <>
      {items.map((nestedarr)=>{
          return(
            <h1 key={nestedarr}>{nestedarr}</h1>

         )
       })}
       </>
      )

    })}
    
    </div>
  
)
}

export default APP;
