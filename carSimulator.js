function carSimulator(marka, model, kilometre, fiyat) {
  let araba = {
    marka: marka,
    model: model,
    kilometre: kilometre,
    fiyat: fiyat,
    depo: 50,
    getPrice: function () {
      return `Arabanın güncel piyasa değeri ${this.fiyat} TL'dir.`;
    },
    refuel: function (eklenecekYakıtMiktarı) {
      this.depo += eklenecekYakıtMiktarı;
      if (this.depo > 100) this.depo = 100;
      return `Depo %${this.depo} doludur.`;
    },
    drive: function (GidilecekKilometre) {
      let eksilecekYakit = Math.floor(GidilecekKilometre / 100) * 5;
      let azalacakFiyat = Math.floor(GidilecekKilometre / 100) * 50;
      if (this.depo < eksilecekYakit) {
        return 'Yeterli yakıt yok, arabanın kilometresi eklenemedi.';
      }
      this.kilometre += GidilecekKilometre;
      this.depo -= eksilecekYakit;
      this.fiyat -= azalacakFiyat;
      return (
        'Arabanin su anki kilometresi ' +
        this.kilometre +
        ' kilometre, deposu ise ' +
        this.depo +
        ' litredir'
      );
    },
  };
  return araba;
}

module.exports = carSimulator;
