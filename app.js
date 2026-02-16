  
  const parent = React.createElement("div",{id:"parent"},React.createElement("div",{id:"child"},"This is the child element")); 


  const heading = React.createElement("h1",{id:"heading",xyz: "abc"},
    "Hello World from React..!");
    console.log(heading);

    const root = ReactDOM.createRoot(document.getElementById("root"));
    
    root.render(heading);
    