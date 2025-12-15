import React, { useState } from "react"
import Input from "./components/Input"
import Button from "./components/Button"
import Header from "./components/Header"
import RepoList from "./components/RepoList"
import Api from "./api/api"

export default function App() {
  const [input, setInput] = useState('')
  const [repos, setRepos] = useState([])

  function getReposData (reposData) {
    return reposData.map(repo => {
      const repoObject = {
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        id: repo.id
      }

      return repoObject
    })
  }

  async function searchUserRepos () {
    try {
      const request = await Api.get(`users/${input}/repos`)
      setRepos(getReposData(request.data))
    } catch (error) {
      throw new Error(error)
    }
  }

  return (
    <>
      <Header/>
      <div className="container">
        <Input setValue={setInput}/>
        <Button onClick={searchUserRepos}/>
        <div className='repoList'>
          {repos.length === 0 ? (
            <span>Nenhum Repositório Encontrado.</span>
          ) : (
            repos.map(repo => (
              <RepoList
                key={repo.id}
                name={repo.name}
                description={repo.description}
                url={repo.url}
              />
            ))
          )}
          </div>
        </div>
    </>
  )
}