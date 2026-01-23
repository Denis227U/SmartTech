abstract class BaseComponent<T extends object> {
  protected state: T

  constructor(initialState: T) {
    this.state = this.getProxyState(initialState)
  }

  getProxyState<K extends keyof T & string = keyof T & string>(
    initialState: T
  ): T {
    return new Proxy(initialState, {
      get: (target: T, prop: K): T[K] => {
        return target[prop as K]
      },
      set: (target: T, prop: K, newValue: T[K]) => {
        const oldValue = target[prop]

        target[prop] = newValue

        if (newValue !== oldValue) {
          this.updateUI()
        }

        return true
      },
    })
  }

  abstract updateUI(): void
}

export default BaseComponent
