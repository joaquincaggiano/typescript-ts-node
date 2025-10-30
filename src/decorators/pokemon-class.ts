const printToConsole = (constructor: Function) => {
  console.log(constructor);
};

const printToConsoleConditional = (print: boolean = false): Function => {
  if (print) {
    return printToConsole;
  }
  return () => {};
};

const bloquearPrototipo = function (constructor: Function) {
  Object.seal(constructor); // Prevents the modification of attributes of existing properties, and prevents the addition of new properties.
  Object.seal(constructor.prototype);
};

function checkValidPokemonId() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;
    descriptor.value = (id: number) => {
      if (id < 1 || id > 800) {
        return console.error(`No existe el pokemon con el id: ${id}`);
      }
      return originalMethod(id);
    };
  };
}

function readOnly(isWritable: boolean = true): Function {
  return function (target: any, propertyKey: string) {
    const descriptor: PropertyDescriptor = {
      get() {
        return "https://pokeapi.co/api/v2/pokemon";
      },
      set(this, val) {
        Object.defineProperty(this, propertyKey, {
          value: val,
          writable: !isWritable,
          enumerable: false,
        });
      },
    };

    return descriptor;
  };
}

@bloquearPrototipo
@printToConsoleConditional(false)
export class Pokemon {
  @readOnly()
  public publicApi: string = "https://pokeapi.co/api/v2/pokemon";

  constructor(public name: string) {}

  @checkValidPokemonId()
  savePokemonToDB(id: number) {
    console.log(`Pokemon guardado en la base de datos: ${id}`);
  }
}
