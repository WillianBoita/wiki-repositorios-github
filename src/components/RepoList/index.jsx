import React from 'react'

export default function RepoList({ name, description, url }) {

  return (
      <div className='repoItem'>
        <h3>Nome: {name}</h3>
        <span>Descrição: {description}</span>
        <a target='_blank' rel='noreferrer' href={url}>Url: {url}</a>
      </div>
  )
}