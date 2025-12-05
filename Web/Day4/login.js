document.querySelector('button').addEventListener
(
    "click" , async function() {
        let data1 = document.getElementById('x1').value;
        let data2 = document.getElementById('x2').value;
        //console.log(data1, data2);

        // let regexpEmail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
        // let regexpPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$\-\^]).{4,8}$/;

        let regexpEmail = /^([A-z0-9_\.]+)@([A-z0-9\-]+)\.([A-z]{2,})$/;
        let regexpPassword = /^(?=.*[a-z])(?=.*[\d])(?=.*[A-z])(?=.*[@#\{\-\^\$]).{4,8}$/;

        if(!regexpEmail.test(data1) || !regexpPassword.test(data2)) {
            document.getElementById('result').innerHTML='Invalid Email or Password';
        }
        else { 
            try{
                let apivalue = await fetch('https://fakestoreapi.com/users');
                let result = await apivalue.json();
                console.log(result);

                document.getElementById('result').innerText = result.filter(value=>value.email == data1 && value.password==data2 ).length==0 ? "Invalid Credential" : "Valid Crendential";
            }   
            catch(err) {

            }
        }
    }
);

