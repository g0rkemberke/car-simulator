function carSimulator(marka, model, kilometre, fiyat) {
  return {
    marka,
    model,
    kilometre,
    fiyat,
    depo: 50,

    getPrice() {
      return `Arabanın güncel piyasa değeri ${this.fiyat} TL'dir.`;
    },

    refuel(amount) {
      this.depo += amount;
      if (this.depo > 100) {
        this.depo = 100;
      }
      return `Depo %${this.depo} doludur.`;
    },

    drive(km) {
      const yuzKm = Math.floor(km / 100);

      this.kilometre += km;
      this.depo -= yuzKm * 5;
      if (this.depo < 0) {
        this.depo = 0;
      }

      this.fiyat -= yuzKm * 50;

      return `Arabanın güncel kilometresi ${this.kilometre} km'dir.`;
    },
  };
}

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = carSimulator;
