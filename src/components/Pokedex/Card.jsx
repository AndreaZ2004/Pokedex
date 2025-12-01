
export const Card = (props)=>{
    const { id = 0, name = 'Pokemon', defaultImgUri = '' } = props;
    const variant = (id % 5) + 1; // 1..5
    return (
        <section className={`p-4 rounded-lg shadow-md pokemon-card variant-${variant} flex flex-col items-center`}>
            <div className="w-full flex items-center justify-center mb-3">
                <img src={defaultImgUri} alt={name} className="pokemon-img" />
            </div>
            <h2 className="text-center font-semibold">{name}</h2>
            <small className="text-gray-500">#{id}</small>
        </section>
    );
}
