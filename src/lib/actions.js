export const createTaskAction = async(formData) => {
    "use server";
    const name = formData.get("name");
    console.log(formData); 
}
/*
FormData {
  name: 'Buldak',
  category: 'Noodles',
  price: '300',
  company: 'Mama',
  stock: '27'
}
*/