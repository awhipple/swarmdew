import Avocado from "./node_modules/avocado2d/engine/GameEngine.js";
import Circle from "./node_modules/avocado2d/gfx/shapes/Circle.js";

window.onload = function () {
  new Game().start();
};

export default class Game {
  constructor(options = {}) {
    this.avo = new Avocado({
      width: 1000,
      height: 1000,
      bgColor: "#000",
      ...options
    });

    // Debug
    // window.avo = this.avo;
    // this.engine.setProd();
  }

  start() {
    this.avo.load().then(() => {

      var circle = new Circle({x: 500, y: 500}, 30, {color: "#00f"});
      this.avo.register(circle);

      this.avo.onUpdate(() => {
        
        // {Loop Code}

      });
    });
  }

}
