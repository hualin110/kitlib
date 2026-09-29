class Event {
  constructor(type, target, page, data) {
    this.type = type;
    this.id = new Date().getTime();
    this.target = target || {};
    this.page = page || "";
    this.data = data || {};
  }
}
class ModalEvent extends Event {
  static MODAL_SURE = "mlsure";
  static MODAL_CANCEL = "mlcancel";
  static MODAL_CLOSE = "mlclose";
  static MODAL_RESET = "mlreset";
  static MODAL_ATTACHED = "mlattached";
  constructor(type, target, page, data) {
    super(type, target, page, data);
  }
}
module.exports = {
  Event,
  ModalEvent
}