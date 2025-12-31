//the below code post or upload the data into server as free fake api not upload but shown as uploaded

fetch('https://jsonplaceholder.typicode.com/todos',
      {
            method:'POST',
            headers:{'content-type':'application/json'},
            body:JSON.stringify({
                  userId:211,
                  id:400,
                  title:'test',
                  completed:true
            })
      }
)
      .then((response) => response.json())
      .then((value)=>console.log(value))