#!/usr/bin/env node
import { Command } from 'commander'
import { addScreen } from '../src/commands/add-screen'
import { addScene } from '../src/commands/add-scene'
import { addSequence } from '../src/commands/add-sequence'
import { addEffect } from '../src/commands/add-effect'
import { addTransition } from '../src/commands/add-transition'
import { init } from '../src/commands/init'

const program = new Command()

program
  .name('motion')
  .description('CLI do Remotion Motion Design Framework')
  .version('0.1.0')

program
  .command('add <type> <name>')
  .description(
    'Adiciona um novo artefato ao projeto (screen, scene, sequence, effect, transition)',
  )
  .action((type: string, name: string) => {
    switch (type) {
      case 'screen':
        return addScreen(name)
      case 'scene':
        return addScene(name)
      case 'sequence':
        return addSequence(name)
      case 'effect':
        return addEffect(name)
      case 'transition':
        return addTransition(name)
      default:
        console.error(`Tipo desconhecido: ${type}`)
        process.exit(1)
    }
  })

program
  .command('init')
  .description('Inicializa a estrutura de pastas do projeto')
  .action(() => init())

program.parse()
