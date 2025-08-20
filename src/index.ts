import { Definition } from "@hotwired/stimulus"

export interface ECMAScriptModule {
  __esModule: boolean
  default?: object
}

export async function definitionsFromContext(context: any): Promise<Definition[]> {
  const keys = context.keys()
  const definitions = await Promise.all(
    keys.map(async (key: any) => {
      const module = await context(key)
      const identifier = identifierForContextKey(key)
      if (identifier) {
        return definitionForModuleAndIdentifier(module, identifier)
      }
    })
  )
  return definitions.filter(Boolean) as Definition[]
}

export function definitionForModuleAndIdentifier(module: ECMAScriptModule, identifier: string): Definition | undefined {
  const controllerConstructor = module.default as any
  if (typeof controllerConstructor == "function") {
    return { identifier, controllerConstructor }
  }
}

export function identifierForContextKey(key: string): string | undefined {
  const logicalName = (key.match(/^(?:\.\/)?(.+)(?:[/_-]controller\..+?)$/) || [])[1]
  if (logicalName) {
    return logicalName.replace(/_/g, "-").replace(/\//g, "--")
  }
}
