import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Gallary() {
  return (
    <div className="flex mt-10">
      <div className="w-1/4 bg-gray-300 p-4">
        <ul className="space-y-2">
          <li>
            <Link to="web">Web</Link>
          </li>
          <li>
            <Link to="mobile">Mobile</Link>
          </li>
        </ul>
      </div>

      <div className="w-3/4 bg-red-300 p-4">
        <Outlet />
      </div>
    </div>
  )
}
