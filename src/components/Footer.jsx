import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between">
          <div>
            <h3 className="font-bold">رستوران</h3>
            <p className="text-sm">دمو فروشگاه رستوران با React + Redux Toolkit</p>
          </div>
          <div className="mt-4 md:mt-0">
            <p className="text-sm">تماس: hello@example.com</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
