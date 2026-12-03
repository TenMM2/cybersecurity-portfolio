/// <reference types="node" />
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { content } from '../../i18n/content'

describe('project previews', () => {
  it('has an image and a depth map for every project', () => {
    for (const project of content.en.projects.items) {
      expect(existsSync(`public/projects/${project.preview}.webp`)).toBe(true)
      expect(existsSync(`public/projects/${project.preview}.depth.png`)).toBe(true)
    }
  })

  it('labels every private project preview as a mock-up, in both languages', () => {
    for (const { projects } of [content.en, content.es]) {
      for (const project of projects.items) {
        if (project.link === null || project.preview === 'procurement') expect(project.mockup).toBe(true)
      }
    }
  })
})
