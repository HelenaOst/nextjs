import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.page}>
        <ul>
            <li>
                <Link href={'/see'}>See all cars</Link>
            </li>
            <li>
                <Link href={'/add'}>Add a car</Link>
            </li>
        </ul>
    </div>
  );
}
