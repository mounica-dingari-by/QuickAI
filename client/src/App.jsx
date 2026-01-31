import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import GenerateImages from './pages/GenerateImages'
import RemoveObject from './pages/RemoveObject'
import { WriteArticle } from './pages/WriteArticle'
import Community from './pages/Community'
import BlogTitles from './pages/BlogTitles'
import ReviewResume from './pages/ReviewResume'
import RemoveBackground from './pages/RemoveBackground'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='write-article' element={<WriteArticle />} />
          <Route path="generate-images" element={<GenerateImages />} />
          <Route path="remove-object" element={<RemoveObject />} />
          <Route path="remove-background" element={<RemoveBackground />} />
          <Route path="community" element={<Community />} />
          <Route path="blog-titles" element={<BlogTitles />} />
          <Route path="review-resume" element={<ReviewResume />} />
        </Route>
      </Routes></div>
  )
}

export default App