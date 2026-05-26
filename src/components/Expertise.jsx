import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const serviceIcons = {
  "01": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Gears / Automation */}
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  "02": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Network / SMO */}
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  ),
  "03": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Megaphone / SMM */}
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  ),
  "04": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Smartphone / App Dev */}
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
  "05": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Video Production */}
      <path d="M23 7l-7 5 7 5V7z" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  ),
  "06": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Figma/Pencil / UI UX */}
      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
    </svg>
  ),
  "07": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Book / Content Marketing */}
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  "08": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Speech bubble / WhatsApp */}
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  ),
  "09": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Code / Web Dev */}
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  ),
  "10": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Search / SEO */}
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  ),
  "11": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Target / SEM */}
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  "12": (className) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Shield / Brand Management */}
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
};

const partnerLogos = [
  {
    name: 'Meta',
    icon: (
      <svg viewBox="0 0 24 24" fill="#0081FB" className="h-6 w-auto">
        <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"/>
      </svg>
    )
  },
  {
    name: 'Google',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-auto">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.87-2.6-3.01-4.53-5.84-4.53z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
    )
  },
  {
    name: 'Shopify',
    icon: (
      <svg viewBox="0 0 24 24" fill="#95BF47" className="h-6 w-auto">
        <path d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z"/>
      </svg>
    )
  },
  {
    name: 'PrestaShop',
    icon: (
      <svg viewBox="0 0 24 24" fill="#df0067" className="h-6 w-auto">
        <path d="M11.558 1.034C5.174 1.034 0 6.21 0 12.592c0 1.258.201 2.47.574 3.597l.002-.007a12.415 12.415 0 01.53-1.787l.011-.03c.085-.222.179-.442.277-.66l.084-.181c.08-.171.165-.34.253-.507c.036-.068.07-.136.108-.203c.02-.038.044-.073.064-.11.094-.166.19-.332.29-.493l.075-.114c.125-.195.256-.386.393-.573l.035-.05c.144-.193.295-.38.451-.563l.1-.118c.155-.177.315-.35.481-.517l.099-.097a10.321 10.321 0 01.546-.503c.74-2.48 3.005-4.285 5.686-4.285c1.079 0 2.152.31 3.071.873a6.017 6.017 0 012.211 2.407l.007.015.04.074v.003l.004.002a9.925 9.925 0 011.567 1.198c.04.037.081.071.12.109.002 0 .006.005.007.006l-.002-.006-.001-.004v-.003l.042-.084c.377-2.384 1.43-4.102 2.67-4.102c.934 0 1.762.975 2.276 2.476l.005.016.001.002c.145.158.287.331.424.521l.007.01.021.067-.02-.078c-1.542-4.569-5.863-7.857-10.952-7.857zM9.927 5.477C7.586 5.52 5.34 7.132 4.574 9.365l-.012.034a10.14 10.14 0 011.315-.895c2.806-1.656 6.479-1.646 9.278.016-.895-1.653-2.631-2.819-4.5-3.004a5.14 5.14 0 00-.728-.039zm9.834.5a1.36 1.36 0 00-.39.067c-1.265.562-1.719 2.073-2.031 3.303l-.016.072c.365-.62.808-1.215 1.396-1.642.835-.687 2.105-.655 2.916.053.308.326.141.008.031-.22-.342-.75-1.025-1.653-1.906-1.634zM21.67 7.98zm-9.32.335l-1.07 3.27-.002.005-.006.002-4.498 1.112h-.009l4.456 1.087c.105.11.227.205.36.28h.002c.042.024.085.045.129.065l.01.005c.041.018.083.033.126.047l.021.008c.04.013.08.023.12.032l.033.008a1.677 1.677 0 00.318.033 1.546 1.546 0 001.43-.948c.08-.186.123-.39.123-.604v-.011l-.001-.012c-.001-.054-.004-.107-.01-.16l-.001-.002a1.506 1.506 0 00-.026-.153l-.001-.004a1.511 1.511 0 00-.096-.288v-.003a1.521 1.521 0 00-.348-.49v-.003zm3.148.626c.048 1.008.036 2.046-.1 3.057-.17 2.018-1.19 3.798-1.972 5.616l-.03.08-.035.086c1.51-1.522 3.17-3.04 3.969-5.082.383-.636.118-1.342-.115-1.976-.17-.877-1.069-1.278-1.717-1.781zm6.172.572l-.588 2.688a1.764 1.764 0 00-.047.2c-.002.02-.007.04-.01.06a1.76 1.76 0 00-.016.222l-.002.031h.003c0 .628.297 1.136.663 1.137a.41.41 0 00.182-.045l.027-.015a.537.537 0 00.07-.047c.013-.01.024-.022.036-.033a.752.752 0 00.137-.168l.03-.054a1.23 1.23 0 00.052-.108l.017-.04c.02-.053.038-.108.053-.166l.002-.002.001-.003.404-.451-.407-.456v.001l-.02-.063zm-4.381.856c.69 1.716.85 3.707.091 5.43-.49 1.368-1.587 2.463-1.874 3.905.73.115 1.468.176 2.21.186 2.166.029 4.332-.42 6.284-1.365-2.04-2.869-4.121-5.755-6.711-8.156zm-4.948.977a.583.583 0 110 1.166.583.583 0 010-1.166zm9.352.37c.138 0 .249.19.249.426s-.111.426-.249.426c-.137 0-.248-.19-.248-.426 0-.235.11-.426.248-.426zm-4.044.184c-.016.112-.033.209-.05.29l-.006.023c-.01.05-.022.094-.033.128-.48 1.417-1.275 2.52-2.36 3.697-.147.16-.301.32-.459.484a58.883 58.883 0 01-1.196 1.205c-.112.11-.259.261-.425.436-.103.287-.22.61-.318.95-.044-.016-.086-.031-.131-.049-2.108-.815-3.519-1.904-3.519-1.904s1.086 1.414 2.915 2.74c.177.129.351.24.522.339-.075 1.194.452 2.34 2.83 2.682a4.81 4.81 0 001.228.008l-.01-.029a.062.062 0 00-.004-.01s-.167-.133-.379-.377a3.842 3.842 0 01-.584-.897 3.382 3.382 0 01-.266-.862 3.176 3.176 0 01-.006-.972c.017-.12.04-.241.072-.366.093-.374.255-.772.507-1.192l.002-.003.241-.404c1.103-1.86 1.797-3.275 1.506-5.441a8.943 8.943 0 00-.078-.476zm4.668.576zm.013.203l.003.036v.01c0 .013-.003.025-.003.038 0-.014.003-.028.003-.043 0-.014-.002-.026-.003-.04zm-.012.275v.001l-.002.01-.002.014.004-.025zm1.353 5.928c-2.553 1.138-5.44 1.44-8.192 1.007-.14 1.108.384 2.218 1.214 2.93l.012.01c2.703-.433 4.975-2.168 6.966-3.946z"/>
      </svg>
    )
  },
  {
    name: 'HubSpot',
    icon: (
      <svg viewBox="0 0 24 24" fill="#FF7A59" className="h-6 w-auto">
        <path d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"/>
      </svg>
    )
  },
  {
    name: 'Zoho',
    icon: (
      <svg viewBox="0 0 512 176" fill="none" className="h-6 w-auto">
        <g>
          <path d="M228.647779,174.914807 C224.74262,174.914807 220.786745,174.103345 216.983019,172.429706 L216.983019,172.429706 L135.836867,136.268952 C121.331992,129.827976 114.789583,112.736567 121.230559,98.2316926 L157.391314,17.0855401 C163.832289,2.58066529 180.923698,-3.96174325 195.428573,2.4792326 L276.574725,38.6399868 C291.0796,45.0809627 297.622008,62.172371 291.181032,76.6772458 L255.020278,157.823398 C250.202225,168.575264 239.653226,174.914807 228.647779,174.914807 Z M223.728293,157.214802 C229.864971,159.953485 237.066692,157.164086 239.805375,151.078124 L275.966129,69.9319719 C278.704812,63.7952941 275.915413,56.5935731 269.829451,53.8548904 L188.632582,17.6941362 C182.495904,14.9554536 175.294183,17.7448525 172.555501,23.830814 L136.394747,104.976966 C133.656064,111.113644 136.445463,118.315365 142.531424,121.054048 L223.728293,157.214802 Z" fill="#089949"></path>
          <path d="M483.193116,174.965523 L394.338079,174.965523 C378.463863,174.965523 365.531195,162.032855 365.531195,146.158639 L365.531195,57.3036019 C365.531195,41.4293858 378.463863,28.4967178 394.338079,28.4967178 L483.193116,28.4967178 C499.067332,28.4967178 512,41.4293858 512,57.3036019 L512,146.158639 C512,162.032855 499.067332,174.965523 483.193116,174.965523 Z M394.338079,45.131679 C387.643521,45.131679 382.166156,50.6090443 382.166156,57.3036019 L382.166156,146.158639 C382.166156,152.853196 387.643521,158.330562 394.338079,158.330562 L483.193116,158.330562 C489.887673,158.330562 495.365039,152.853196 495.365039,146.158639 L495.365039,57.3036019 C495.365039,50.6090443 489.887673,45.131679 483.193116,45.131679 L394.338079,45.131679 Z" fill="#F9B21D"></path>
          <path d="M150.443174,73.5835487 L138.474117,100.361779 C138.321968,100.666077 138.169819,100.919659 138.01767,101.173241 L142.683573,129.980125 C143.748617,136.623966 139.234862,142.862076 132.641737,143.92712 L44.9024596,158.127696 C41.7073299,158.63486 38.4614838,157.874115 35.8242338,155.99761 C33.1869839,154.121105 31.4626281,151.28099 30.9554647,148.08586 L16.754888,60.3465826 C16.2477245,57.1514529 17.0084697,53.9056068 18.8849745,51.2683568 C20.7614792,48.6311068 23.6015946,46.9067511 26.7967243,46.3995876 L114.536002,32.199011 C115.195314,32.0975783 115.854627,32.0468619 116.463223,32.0468619 C122.295603,32.0468619 127.519386,36.3070349 128.482997,42.2915637 L133.199617,71.3013132 L145.574405,43.5594723 L144.915093,39.6543137 C142.379275,23.982963 127.570102,13.2818142 111.898752,15.8176314 L24.1594744,30.0182081 C16.6027389,31.1846841 9.90818135,35.292708 5.44514296,41.5308185 C0.931388228,47.768929 -0.843683858,55.3763808 0.37350843,62.9838326 L14.5740851,150.72311 C15.7912774,158.330562 19.8993014,164.974403 26.1374119,169.488158 C31.0568973,173.089018 36.8892771,174.914807 42.9245222,174.914807 C44.4460125,174.914807 46.0182192,174.813374 47.5904259,174.559792 L135.329703,160.359216 C151.001054,157.823398 161.702203,143.014225 159.166386,127.342875 L150.443174,73.5835487 Z" fill="#E42527"></path>
          <g fill="#226DB4">
            <path d="M7.56253458,98.091211 L20.4444863,69.2336105 L16.7929094,42.4046638 C16.3364623,39.2095341 17.1986402,36.0144043 19.1765777,33.4278707 C21.1545151,30.8413371 23.9946305,29.1676977 27.2404766,28.7619669 L115.284052,16.7929094 C115.841932,16.7421931 116.399812,16.6914767 116.957691,16.6914767 C119.594941,16.6914767 122.130759,17.5536546 124.311562,19.1765777 C124.717292,19.4808757 125.072307,19.8358901 125.427321,20.1401882 C129.33248,16.0321642 134.454831,13.0906162 140.185778,11.8227076 C138.562855,9.59118839 136.635633,7.61325093 134.353398,5.88889518 C128.21672,1.22299142 120.659985,-0.754946052 113.052533,0.259380854 L24.9075247,12.2284383 C17.3000729,13.2427653 10.5040826,17.1986402 5.88889518,23.335318 C1.22299142,29.4719958 -0.754946052,37.0287312 0.259380854,44.636183 L7.56253458,98.091211 Z"></path>
            <path d="M157.378619,112.9511 L145.815292,27.74764 C139.3236,27.9505054 134.099816,33.326438 134.099816,39.8688465 L134.099816,64.8720048 L140.946523,115.182619 C141.40297,118.377749 140.540792,121.572879 138.562855,124.159412 C136.584917,126.745946 133.744802,128.419585 130.498956,128.825316 L42.4553802,140.794374 C39.2602504,141.250821 36.0651206,140.388643 33.478587,138.410706 C30.8920534,136.432768 29.218414,133.592653 28.8126833,130.346807 L24.7553756,100.474879 L11.8734239,129.33248 L12.329871,132.578326 C13.3441979,140.185778 17.3000729,146.981768 23.4367507,151.596955 C28.5083852,155.451398 34.5436303,157.480051 40.8324571,157.480051 C42.1510821,157.480051 43.4697071,157.378619 44.788332,157.22647 L132.730475,145.358845 C140.337927,144.344518 147.133917,140.388643 151.749104,134.251965 C156.415008,128.115287 158.392946,120.558552 157.378619,112.9511 Z"></path>
          </g>
        </g>
      </svg>
    )
  }
];

export default function Expertise() {
  const [activeIdx, setActiveIdx] = useState(0);

  const services = [
    { num: "01", title: "Marketing Automation", desc: "Streamline workflows and increase efficiency with smart automation tools." },
    { num: "02", title: "Social Media Optimization", desc: "Maximize your brand presence across all social platforms organic reach." },
    { num: "03", title: "Social Media Marketing", desc: "Engage communities with targeted paid and organic campaigns." },
    { num: "04", title: "App Development", desc: "Scalable, high-performance mobile applications for iOS and Android." },
    { num: "05", title: "Video Production", desc: "High-quality video content that tells your story effectively." },
    { num: "06", title: "UI/UX Design", desc: "Intuitive, user-centric designs that improve engagement and conversion." },
    { num: "07", title: "Content Marketing", desc: "Storytelling strategies that attract, educate, and convert your audience." },
    { num: "08", title: "WhatsApp Marketing", desc: "Direct, automated communication channels to nurture and convert leads." },
    { num: "09", title: "Website Development", desc: "Fast, SEO-friendly, and conversion-optimized websites." },
    { num: "10", title: "Search Engine Optimization", desc: "Rank higher and drive organic traffic with AI-driven SEO strategies." },
    { num: "11", title: "Search Engine Marketing", desc: "High-intent paid search campaigns aimed at maximizing ROI." },
    { num: "12", title: "Brand Management", desc: "Protect and elevate your brand reputation and identity online." }
  ];

  const activeService = services[activeIdx];

  return (
    <section className="pt-12 pb-0 px-6 md:px-16 max-w-7xl mx-auto z-10 relative overflow-hidden" id="expertise">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 lg:gap-x-16 gap-y-6">
        {/* Left Side: Title & Active Service Details (Single Viewport) */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full py-4">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs uppercase tracking-[0.25em] text-white/50 font-bold block mb-3">
                Our Services
              </span>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-6 leading-tight">
                Cruise Towards <br/>
                Intelligent Digital Marketing <br/>
                With Our <span className="text-outline">Tailored Services</span>
              </h2>
            </motion.div>

            {/* Dynamic Content Display (Updates on hover of right items) */}
            <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden min-h-[220px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col h-full"
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-mono font-bold text-[#2ea3f2]">
                      {activeService.num}
                    </span>
                    {serviceIcons[activeService.num]("w-7 h-7 text-[#2ea3f2] drop-shadow-[0_0_10px_rgba(46,163,242,0.3)]")}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">
                    {activeService.title}
                  </h3>
                  <p className="text-sm text-white/60 font-light leading-relaxed mb-6">
                    {activeService.desc}
                  </p>
                  
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2ea3f2] hover:text-white transition-colors duration-300 mt-auto cursor-pointer w-fit">
                    Learn more <span className="inline-block transform translate-x-0 hover:translate-x-1 transition-transform">→</span>
                  </div>
                </motion.div>
              </AnimatePresence>
              {/* Subtle background glow */}
              <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#2ea3f2]/10 blur-2xl rounded-full pointer-events-none"></div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Services Index List */}
        <div className="lg:col-span-7 py-4">
          {/* Desktop/Tablet View: 2-column Hover Index List */}
          <div className="hidden sm:grid grid-cols-2 gap-x-8 gap-y-1">
            {services.map((service, idx) => (
              <div 
                key={idx}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`flex items-center gap-4 py-3.5 border-b border-white/5 cursor-pointer group transition-all duration-300 ${
                  activeIdx === idx ? 'border-b-[#2ea3f2]' : 'hover:border-b-white/20'
                }`}
              >
                {serviceIcons[service.num](`w-5 h-5 transition-colors duration-300 ${
                  activeIdx === idx ? 'text-[#2ea3f2]' : 'text-white/30 group-hover:text-white/60'
                }`)}
                <span className={`text-base md:text-lg font-medium transition-all duration-300 ${
                  activeIdx === idx ? 'text-white translate-x-2' : 'text-white/60 group-hover:text-white group-hover:translate-x-1'
                }`}>
                  {service.title}
                </span>
              </div>
            ))}
          </div>

          {/* Mobile View: Accordion (Tap to expand) */}
          <div className="sm:hidden flex flex-col gap-2">
            {services.map((service, idx) => {
              const isOpen = activeIdx === idx;
              return (
                <div 
                  key={idx} 
                  className={`border border-white/10 rounded-xl overflow-hidden bg-white/5 transition-all duration-300 ${
                    isOpen ? 'border-[#2ea3f2]' : ''
                  }`}
                >
                  <button
                    onClick={() => setActiveIdx(idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-3">
                      {serviceIcons[service.num](`w-5 h-5 ${isOpen ? 'text-[#2ea3f2]' : 'text-white/40'}`)}
                      <span className={`text-sm font-semibold ${isOpen ? 'text-white' : 'text-white/80'}`}>
                        {service.title}
                      </span>
                    </div>
                    <span className={`text-xs transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#2ea3f2]' : 'text-white/40'}`}>
                      →
                    </span>
                  </button>
                  
                  {/* Expanded Content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="px-5 pb-5 pt-1 border-t border-white/5 bg-white/[0.01]"
                      >
                        <p className="text-xs text-white/60 leading-relaxed mb-4">
                          {service.desc}
                        </p>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#2ea3f2]">
                          Learn more <span>→</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Integrated Partner Logos (Horizontal Reverse Ticker, Extremely Simple & Compact) */}
        <div className="lg:col-span-12 mt-10 border-t border-white/10 pt-6">
          <div className="marquee-container py-2">
            <div className="marquee-content-reverse flex gap-6 items-center">
              {partnerLogos.map((partner, idx) => (
                <div 
                  key={`p-1-${idx}`} 
                  className="flex items-center gap-3 shrink-0 select-none bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-5 py-2.5"
                >
                  <div className="h-6 flex items-center justify-center">
                    {partner.icon}
                  </div>
                  <span className="text-sm font-semibold tracking-wider text-white">
                    {partner.name}
                  </span>
                </div>
              ))}
              {partnerLogos.map((partner, idx) => (
                <div 
                  key={`p-2-${idx}`} 
                  className="flex items-center gap-3 shrink-0 select-none bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-5 py-2.5"
                >
                  <div className="h-6 flex items-center justify-center">
                    {partner.icon}
                  </div>
                  <span className="text-sm font-semibold tracking-wider text-white">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
