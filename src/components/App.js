import React from 'react'

const App = () => {
  return (
    <div id="main">
               {/* Do not remove the main div */}
      <ol key="relativeList">
        <li key="relativeListItem1">Grandfather</li>
        <li key="relativeListItem2">Grandmother</li>
        <li key="relativeListItem3">Uncle</li>
        <li key="relativeListItem4">Aunt</li>
        <li key="relativeListItem5">Cousin</li>
      </ol>
    </div>
  )
}

export default App
