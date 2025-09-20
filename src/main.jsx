import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { UpdateState } from '../../my-react-app/src/Basic_React/UpdateState.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UpdateState/>
  </StrictMode>,
)
