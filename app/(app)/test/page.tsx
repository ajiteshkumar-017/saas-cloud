import React from 'react'

function page() {
  return (
    <div><div className="p-8 space-y-4">
      <button className="btn btn-primary">Primary Button</button>
      <progress className="progress progress-primary w-full" value="70" max="100"></progress>
      <div className="alert alert-info">
        <span>DaisyUI is working!</span>
        <div className="p-8 space-y-4">
                      <button className="btn">Default</button>
                      <button className="btn btn-primary">Primary</button>
                      <button className="btn btn-secondary">Secondary</button>
                      <button className="btn btn-accent">Accent</button>
                      <button className="btn btn-primary">
                                DaisyUI OK
                                </button>
                    </div>
      </div>
    </div></div>
  )
}

export default page