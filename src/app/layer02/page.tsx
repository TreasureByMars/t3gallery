import Link from "next/link"
export default function Layer2Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#00fff7] to-[#0913d9] text-white">
        (Second page yaaaas)
        <p>
          <br></br>
        </p>

        <img src="/P3R Logo.png" width={300} height={300} alt="P3R Logo"/>

        <div className="aura text-orange-600">
          <div className="card bg-[#f07dca] [--card-p:0.2rem]">
            <div className="card-body">

        <form className="fieldset bg-[#f9e0f3] border-[#f085e0] text-[#120000] theme-light rounded-box w-xs border p-3">
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input type="email" className="input validator bg-[#ffffff]" placeholder="donaldtrump@quitefrankly.us.gov" required />
            <p className="validator-hint hidden">Required</p>
          </fieldset>

          <label className="fieldset">
            <span className="label">Password</span>
            <input type="password" className="input validator bg-[#ffffff]"  placeholder="(e.g., SSN, CVV, etc.)" required />
            <span className="validator-hint hidden">Required</span>
          </label>

          <button className="btn btn-neutral mt-4" type="submit">Login</button>
          <button className="btn btn-ghost text-[#120000] bg-[#f085e0]/30 mt-1" type="reset">Reset</button>
        </form>

            </div>
          </div>
        </div>

        <p>
          <br></br>
        </p>

        {/* <a className="btn btn-wide" href="/">第2層</a> */}
        <Link className="btn btn-wide" href="/">第2層</Link>
    </main>
  );
}