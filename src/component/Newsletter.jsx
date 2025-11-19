

export default function Newsletter() {
    return (
        <>
            <section className="bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] text-white py-14 sm:py-20">
                <div className="container mx-auto">
                    <div className="mx-auto max-w-lg">
                        <strong className="block text-center text-3xl font-bold sm:text-4xl">
                            Want us to email you with the latest blockbuster news?
                        </strong>

                        <form className="mt-6">
                            <div className="relative max-w-lg">
                                <label className="sr-only" htmlFor="email"> Email </label>

                                <input
                                    className="w-full rounded-full text-black border-gray-200 bg-gray-100 p-4.5 pe-32 text-sm font-medium"
                                    id="email"
                                    type="email"
                                    placeholder="john@doe.com"
                                />

                                <button
                                    className="absolute end-1 top-1/2 -translate-y-1/2 items-center gap-x-2.5 py-3 px-5 text-white rounded-full bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] font-semibold text-base transition hover:opacity-70"
                                >
                                    Subscribe
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}
