import React from 'react'

const Capitalize=(word)=>{
  const lower =word.toLowerCase();
  return lower.charAt(0).toUpperCase()+lower.slice(1);

}


export default function Alert(props){
  return (
   props.alerts && <div className={`alert alert-${props.alerts.type} alert-dismissible fade show`} role="alert">
  <strong>{Capitalize(props.alerts.type)}</strong>: {props.alerts.msg}
  <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
  )
}



