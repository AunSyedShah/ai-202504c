import axios from "axios"
import { useFormik } from "formik"
import { useEffect, useState } from "react"

export default function App() {

  let [students, setStudents] = useState([])


  async function getData() {
    try {
      let res = await axios.get("https://6b178cdb130972d84bdc1201.mockapi.io/students")
      setStudents(res.data);
    } catch (error) {

    }
  }

  async function deleteStudent(id){
    try {
      let res = await axios.delete(`https://6b178cdb130972d84bdc1201.mockapi.io/students/${id}`)
      let temp = students.filter(
        (student) => {
          return student.id !== id
        }
      )
      setStudents(temp)
    } catch (error) {
      
    }
  }


  useEffect(() => {
    getData()
  }, [])

  return (
    <div>
      <table border={1}>
        <thead>
          <th>ID</th>
          <th>Full Name</th>
          <th>Course</th>
          <th>Monthly Fee</th>
          <th colSpan={2}>Actions</th>
        </thead>
        <tbody>
          {
            students.map(
              (student) => {
                return(
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.fullName}</td>
                    <td>{student.course}</td>
                    <td>{student.monthlyFee}</td>
                    <td><button>Update</button></td>
                    <td><button onClick={()=>{deleteStudent(student.id)}}>Delete</button></td>
                  </tr>
                )
              }
            )
          }
        </tbody>
      </table>
    </div>
  )

}
