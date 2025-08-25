
import { useEffect, useState } from 'react'
import './App.css'
import Select from 'react-select'
import axios from 'axios';
import { BASE_URL } from './helper/helper';



const options = [
  { value: 'chocolate', label: 'Chocolate' },
  { value: 'strawberry', label: 'Strawberry' },
  { value: 'vanilla', label: 'Vanilla' }
]

function App() {
  // hook variable / stste variable
  const [options, setOptions] = useState([
                                  { value: 'chocolate', label: 'Chocolate' },
                                  { value: 'strawberry', label: 'Strawberry' },
                                  { value: 'vanilla', label: 'Vanilla' }
  ]);


  // API calling 
  useEffect(() => {
    try {
      axios.get(`${BASE_URL}/api/business-categories`)
      .then(function (response) {
        // handle success
        console.log(response?.data?.data);
        setOptions(response?.data?.data.map((cv,idx,arr) => {
          return {
            "value": cv.name,
            "label": cv.name
          }
                     
        }));
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
      });
        } catch (error) {
      console.log(error)
    }
  },[])
  

  return (
    <>
      <div className="row mt-5">
        <div className="col-2 offset-2">
            <Select options={options} />
        </div>
      </div>
      
    </>
  )
}

export default App
