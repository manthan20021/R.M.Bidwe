import FeatureCard from "@/components/SarvisesCard";


export default function Sarvisess(){
    const SrvessData = [
        {
            "heading": "Building Layout Design and Marking Work",
            "subtext": "Accurate marking and layout planning for buildings before construction begins.",
            "icon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4NjA3RTAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1idWlsZGluZzItaWNvbiBsdWNpZGUtYnVpbGRpbmctMiI+PHBhdGggZD0iTTEwIDEyaDQiLz48cGF0aCBkPSJNMTAgOGg0Ii8+PHBhdGggZD0iTTE0IDIxdi0zYTIgMiAwIDAgMC00IDB2MyIvPjxwYXRoIGQ9Ik02IDEwSDRhMiAyIDAgMCAwLTIgMnY3YTIgMiAwIDAgMCAyIDJoMTZhMiAyIDAgMCAwIDItMlY5YTIgMiAwIDAgMC0yLTJoLTIiLz48cGF0aCBkPSJNNiAyMVY1YTIgMiAwIDAgMSAyLTJoOGEyIDIgMCAwIDEgMiAydjE2Ii8+PC9zdmc+",
        },

         {
            "heading": "Topographic Survey.",
            "subtext": "Detailed mapping of land features such as elevations, slopes, and natural structures.",
            "icon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4NjA3RTAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1zY2FuLWljb24gbHVjaWRlLXNjYW4iPjxwYXRoIGQ9Ik0zIDdWNWEyIDIgMCAwIDEgMi0yaDIiLz48cGF0aCBkPSJNMTcgM2gyYTIgMiAwIDAgMSAyIDJ2MiIvPjxwYXRoIGQ9Ik0yMSAxN3YyYTIgMiAwIDAgMS0yIDJoLTIiLz48cGF0aCBkPSJNNyAyMUg1YTIgMiAwIDAgMS0yLTJ2LTIiLz48L3N2Zz4=",
        },

        {
            "heading": "Area Confirmation.",
            "subtext": "Precise measurement and verification of land area as per official records.",
            "icon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4NjA3RTAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1sYW5kLXBsb3QtaWNvbiBsdWNpZGUtbGFuZC1wbG90Ij48cGF0aCBkPSJtMTIgOCA2LTMtNi0zdjEwIi8+PHBhdGggZD0ibTggMTEuOTktNS41IDMuMTRhMSAxIDAgMCAwIDAgMS43NGw4LjUgNC44NmEyIDIgMCAwIDAgMiAwbDguNS00Ljg2YTEgMSAwIDAgMCAwLTEuNzRMMTYgMTIiLz48cGF0aCBkPSJtNi40OSAxMi44NSAxMS4wMiA2LjMiLz48cGF0aCBkPSJNMTcuNTEgMTIuODUgNi41IDE5LjE1Ii8+PC9zdmc+",
        },

        {
            "heading": "Boundary Fixing.",
            "subtext": "Identifying and marking the exact boundaries of a property to avoid disputes.",
            "icon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4NjA3RTAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1zY2FuLWljb24gbHVjaWRlLXNjYW4iPjxwYXRoIGQ9Ik0zIDdWNWEyIDIgMCAwIDEgMi0yaDIiLz48cGF0aCBkPSJNMTcgM2gyYTIgMiAwIDAgMSAyIDJ2MiIvPjxwYXRoIGQ9Ik0yMSAxN3YyYTIgMiAwIDAgMS0yIDJoLTIiLz48cGF0aCBkPSJNNyAyMUg1YTIgMiAwIDAgMS0yLTJ2LTIiLz48L3N2Zz4=",
        },

        {
            "heading": "Real Estate and Revenue Survey.",
            "subtext": "Land surveys for property transactions, legal verification, and revenue records.",
            "icon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4NjA3RTAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1tYXAtcGluLWhvdXNlLWljb24gbHVjaWRlLW1hcC1waW4taG91c2UiPjxwYXRoIGQ9Ik0xNSAyMmExIDEgMCAwIDEtMS0xdi00YTEgMSAwIDAgMSAuNDQ1LS44MzJsMy0yYTEgMSAwIDAgMSAxLjExIDBsMyAyQTEgMSAwIDAgMSAyMiAxN3Y0YTEgMSAwIDAgMS0xIDF6Ii8+PHBhdGggZD0iTTE4IDEwYTggOCAwIDAgMC0xNiAwYzAgNC45OTMgNS41MzkgMTAuMTkzIDcuMzk5IDExLjc5OWExIDEgMCAwIDAgLjYwMS4yIi8+PHBhdGggZD0iTTE4IDIydi0zIi8+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMyIvPjwvc3ZnPg==",
        },

          {
            "heading": "Road, Canal, Dam, and Railway Survey Work",
            "subtext": "Surveying services for planning and construction of major infrastructure projects.",
            "icon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4NjA3RTAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jb25zdHJ1Y3Rpb24taWNvbiBsdWNpZGUtY29uc3RydWN0aW9uIj48cmVjdCB4PSIyIiB5PSI2IiB3aWR0aD0iMjAiIGhlaWdodD0iOCIgcng9IjEiLz48cGF0aCBkPSJNMTcgMTR2NyIvPjxwYXRoIGQ9Ik03IDE0djciLz48cGF0aCBkPSJNMTcgM3YzIi8+PHBhdGggZD0iTTcgM3YzIi8+PHBhdGggZD0iTTEwIDE0IDIuMyA2LjMiLz48cGF0aCBkPSJtMTQgNiA3LjcgNy43Ii8+PHBhdGggZD0ibTggNiA4IDgiLz48L3N2Zz4=",
        },

         {
            "heading": "DGPS Survey",
            "subtext": "High-precision land measurement using Differential GPS technology.",
            "icon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4NjA3RTAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1icmljay13YWxsLXNoaWVsZC1pY29uIGx1Y2lkZS1icmljay13YWxsLXNoaWVsZCI+PHBhdGggZD0iTTEyIDl2MS4yNTgiLz48cGF0aCBkPSJNMTYgM3Y1LjQ2Ii8+PHBhdGggZD0iTTIxIDkuMTE4VjVhMiAyIDAgMCAwLTItMkg1YTIgMiAwIDAgMC0yIDJ2MTRhMiAyIDAgMCAwIDIgMmg1Ljc1Ii8+PHBhdGggZD0iTTIyIDE3LjVjMCAyLjQ5OS0xLjc1IDMuNzQ5LTMuODMgNC40NzRhLjUuNSAwIDAgMS0uMzM1LS4wMDVjLTIuMDg1LS43Mi0zLjgzNS0xLjk3LTMuODM1LTQuNDdWMTRhLjUuNSAwIDAgMSAuNS0uNDk5YzEgMCAyLjI1LS42IDMuMTItMS4zNmEuNi42IDAgMCAxIC43Ni0uMDAxYy44NzUuNzY1IDIuMTIgMS4zNiAzLjEyIDEuMzZhLjUuNSAwIDAgMSAuNS41eiIvPjxwYXRoIGQ9Ik0zIDE1aDciLz48cGF0aCBkPSJNMyA5aDEyLjE0MiIvPjxwYXRoIGQ9Ik04IDE1djYiLz48cGF0aCBkPSJNOCAzdjYiLz48L3N2Zz4=",
        },

        {
            "heading": "Drone Mapping Survey",
            "subtext": "Advanced aerial mapping using drones for fast and highly accurate land data",
            "icon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4NjA3RTAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1kcm9uZS1pY29uIGx1Y2lkZS1kcm9uZSI+PHBhdGggZD0iTTEwIDEwIDcgNyIvPjxwYXRoIGQ9Im0xMCAxNC0zIDMiLz48cGF0aCBkPSJtMTQgMTAgMy0zIi8+PHBhdGggZD0ibTE0IDE0IDMgMyIvPjxwYXRoIGQ9Ik0xNC4yMDUgNC4xMzlhNCA0IDAgMSAxIDUuNDM5IDUuODYzIi8+PHBhdGggZD0iTTE5LjYzNyAxNGE0IDQgMCAxIDEtNS40MzIgNS44NjgiLz48cGF0aCBkPSJNNC4zNjcgMTBhNCA0IDAgMSAxIDUuNDM4LTUuODYyIi8+PHBhdGggZD0iTTkuNzk1IDE5Ljg2MmE0IDQgMCAxIDEtNS40MjktNS44NzMiLz48cmVjdCB4PSIxMCIgeT0iOCIgd2lkdGg9IjQiIGhlaWdodD0iOCIgcng9IjEiLz48L3N2Zz4=",
        },

        
    ]
    return(
        <div className="w-full flex mt-20 flex-col items-center justify-center">
            {/* heding */}
        <div className="sm:w-full w-[342px] flex flex-col items-center">
        <h1 className="sm:text-4xl text-2xl relative font-bold z-20 text-center">
        Comprehensive Surveying Solutions
      </h1>
      <p className="text-center mt-2 text-sm sm:text-lg  relative z-20">
        We provide a full suite of measurement and mapping services tailored to the specific needs of residential
        <br/>
         and commercial developers.
      </p>
        </div>

        {/* srvisess card */}
        <div className="sm:w-full w-[342px]   sm:mt-20 mt-10 sm:grid flex flex-col items-center justify-between sm:grid-cols-4  sm:gap-20  ">
            {
            SrvessData.map((data, index )=> {
                return <FeatureCard key={index} data1={data} />
            })
            }
            
            
        </div>
        </div>
    )
}