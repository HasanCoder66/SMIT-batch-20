const limit =5;
const page = 1

// const getAllUsersFromDB = async () =>{
//     try {
//         const response = await fetch("http://localhost:5500/api/users")
//         console.log(response);
        
//         const data = await response.json()
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }



const getAllUsersFromDB = async () => {
  try {
    const response = await fetch("http://localhost:5500/api/users");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Fetch error:", error);
  }
};
getAllUsersFromDB()