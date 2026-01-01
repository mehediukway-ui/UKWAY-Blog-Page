export default function Partners() {
    return (
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none sm:flex gap-10" style={{alignItems:'center'}}>
            <h2 className="text-2xl font-semibold leading-8 text-gray-900">
              Our Partners
            </h2>
            <div className="mx-auto mt-10 grid grid-cols-4 items-start gap-x-8 gap-y-10 sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:grid-cols-5 sm:flex" style={{alignItems:'center'}}>
                {/* <div className="flex justify-around -gap-10 mt-5 sm:h-2/3" style={{alignItems:'center'}}> */}
            <img
                src="british-council-1.svg"
                className="col-span-2 object-contain object-left lg:col-span-1"
                alt="Transistor"
                width={158}
                height={48}
            />
                {/* <img src="https://asset.brandfetch.io/id0rFgwq-I/idPR-UVe3Z.png" className="w-2/5 h-1/3" /> */}
              {/* </div> */}
              <img
                className="col-span-2 max-h-12 w-full object-contain object-left lg:col-span-1"
                src="https://asset.brandfetch.io/id0rFgwq-I/idPR-UVe3Z.png"
                alt="Transistor"
                width={158}
                height={48}
              />
            </div>
          </div>
        </div>
      </div>
    )
  }
  