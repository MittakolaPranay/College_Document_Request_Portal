import { useState } from "react";

function UploadComponent({requestId,onUploadComplete}) {


    const [file, setFile] = useState(null);

    let handleFile = (e) => {
        setFile(e.target.files[0]);
    }

    let handleSubmit = async (e) => {
        e.preventDefault();

        let url = "http://localhost:8080/backend/admin-action";

        let formData = new FormData();
        formData.append("document",file);
        formData.append("status","Approved");
        formData.append("id",requestId);

        if(!file){
            alert("please select a file")
            return
        }


        try {

            let req = await fetch(url,
                {
                    method : "POST",
                    body : formData,
                }
            );

            let res = await req.json();
            console.log(res);

            onUploadComplete();
        }catch (e) {
            console.log(e)
        }


    }

    return (
        <>
        <form onSubmit={handleSubmit} className="conatainer m-5 d-flex flex-column justify-content-ceneter align-item-center">
            <div className="mb-3">
                
                <input type="file" className="form-control" onChange={handleFile}/>
                    
            </div>
            <div className="mb-3 form-check">
                <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                    <label className="form-check-label" htmlFor="exampleCheck1">verify the file</label>
            </div>
            <button type="submit" className="btn btn-primary">Submit</button>
        </form>

        
        </>
    )
}

export default UploadComponent;