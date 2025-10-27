
async function getData(e){
    e.preventDefault();
    let form = document.forms.inputform;
    let city=form.inputCity.value;
    let baseurl=`http://api.weatherapi.com/v1/current.json?q=${city}&key=d68a6226b6fd4e3885e62347252710`;
    let res= await axios.get(baseurl);
    let data = res.data;
    Details(data);

}

function Details(data){
    let refele = document.getElementById("details");
          let  trs=` 
            <tr>
            <td> ${data.current.humidity}</td>
            <td> ${data.current.wind_dir}</td>
            <td> ${data.current.temp_c}</td>
            <td> <img src="${data.current.condition.icon}" /> </td>
            </tr>`;
            

           let table=`
           
           <table border="1px">
           <tr>
           <th>HUMIDITY</th>
        
           <th>TEMPERATURE</th>
           </tr>
           ${trs}
           </table>`;
            
    


    refele.innerHTML = table; 
}
