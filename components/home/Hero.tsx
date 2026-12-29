import { Landscape } from "./Landscape";
import { Lesson } from "./Lesson";
import { Recorder } from "./Recorder";
import { Teacher } from "./Teacher";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <Recorder>
      <div className={styles.view}>
        <Landscape id="hero" />
      </div>
      <div className={`column ${styles.layout}`}>
        <div className={styles.words}>
          <h1>Record your screen, quite simply.</h1>
          <p>
            Quitecap captures your screen, your voice and your webcam on Mac and Windows. Every recording stays on your own
            computer.
          </p>
          <div className={styles.actions}>
            <a href="#download" className="button">
              Download
            </a>
            <a href="#app" className="button quiet">
              See how it works
            </a>
          </div>
        </div>
        <div className={styles.window} data-frame="window">
          <div className={styles.title}>
            <i />
            <i />
            <i />
            <span>Science, lesson 4</span>
          </div>
          <Lesson id="hero-lesson" className={styles.lesson} />
          <Teacher id="hero-teacher" className={styles.teacher} />
        </div>
      </div>
    </Recorder>
  );
}
