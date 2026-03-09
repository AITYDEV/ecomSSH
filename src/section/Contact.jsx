import style from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={style.contact}>
      <h2>Contactez-Nous !</h2>
      <div className={style.container}>
        <div className={style.map}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3398.433492199356!2d-8.021414326014288!3d31.594579543474797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafef1a2213e86b%3A0x5c9b9a3777c3a3c!2sPHARMACIE%20SALMA!5e0!3m2!1sfr!2sma!4v1772448098141!5m2!1sfr!2sma"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      
          <form action=""  className={style.form}>
            <input type="text" placeholder="Name" required />
            <input type="text" placeholder="Email" required />
            <textarea placeholder="Message ..." rows="5">

            </textarea>
            <button type="submit">Envoyer</button>
          </form>
       
      </div>
    </section>
  );
}
