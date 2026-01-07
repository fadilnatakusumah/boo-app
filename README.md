# Replication of Boo question page

> ### Working Date: Wednesday 7, 2026
>
> ### Start work: 16:37:02
>
> ### End work: 20:34:10
>
> ### Time Spent/Duration = 3 hours, 57 minutes, 8 seconds

<br/>

## How to run

```
npm install

npm run dev

go to http://localhost:3000
```

## Log of work

### Here I initiated the Next.js app

```
commit 7022f442ec6bc2e502080afc28a8fffead87bf19 <br/>
Author: fadilnatakusumah <fadil.ntksmh@gmail.com> <br/>
Date:   Wed Jan 7 16:37:02 2026 +0700 <br/>
Initial commit from Create Next App <br/>
```

### Then I install necessary packages for the app

```
commit c9b725b3f9a5c6148222c8d3a821770c981340ea<br/>
Author: fadilnatakusumah <fadil.ntksmh@gmail.com><br/>
Date:   Wed Jan 7 16:42:17 2026 +0700 <br/>
feat: install necessary packages and font
```

### First I create a proper layout for the page

```
commit d7d1e147ce2c7f2cdaf7828a8d5352dfc9e81fa4<br/>
Author: fadilnatakusumah <fadil.ntksmh@gmail.com><br/>
Date:   Wed Jan 7 17:06:52 2026 +0700 <br/>
feat: create a layout with dummy component
```

![alt text](docs/layout-design.png)

### Then I update the Navbar according to the design, and create generic Button and Label component

```
commit a7dc92d372a064c3ae8c0537250fb24c46006525<br/>
Author: fadilnatakusumah <fadil.ntksmh@gmail.com><br/>
Date:   Wed Jan 7 17:59:11 2026 +0700 <br/>
feat: done updating navbar, create Button and Label component
```

# ![alt text](docs/navbar.JPG)

### Then I proceed to create the dummy APIs for serving the data

```
commit 349de7f531ae44b896219a7f1f6df32b1549bd01
Author: fadilnatakusumah <fadil.ntksmh@gmail.com>
Date:   Wed Jan 7 18:13:48 2026 +0700
feat: create dummy APIs
```

### Then I revamp the Sidebar according to the design

```
commit 83ef802821c156199e848a33cbe894426d86b045 <br/>
Author: fadilnatakusumah <fadil.ntksmh@gmail.com><br/>
Date:   Wed Jan 7 19:18:20 2026 +0700<br/>
feat: finishup Sidebar component
```

![alt text](docs/sidebar.JPG)

### Then I create the Tags component while also fetching the data from API

```
commit 000998630cb7fb0b357f2de18fec33dfc70e335f
Author: fadilnatakusumah <fadil.ntksmh@gmail.com>
Date:   Wed Jan 7 19:26:59 2026 +0700
feat: done creating Tags (Universes) component
```

### At this point I finished the Feed component, and display its data from API

```
commit 61a04861cb54bf11ff782b7896c7f116a63b502e
Author: fadilnatakusumah <fadil.ntksmh@gmail.com>
Date:   Wed Jan 7 20:17:01 2026 +0700
feat: done create Feed component
```

![alt text](docs/feed.JPG)

### Then I create the Related Posts component with data fetched from API

```
commit a7f30d0eae6ac0c0831736e88b232929bf2b13ce
Author: fadilnatakusumah <fadil.ntksmh@gmail.com>
Date:   Wed Jan 7 20:23:22 2026 +0700
feat: done create Related Posts component
```

### The last part, I make sure the UI is responsible and the toggling on Sidebar is working

```
commit 17a2cb46895ed06e94e98747c085badb48c7a05a (HEAD -> master)
Author: fadilnatakusumah <fadil.ntksmh@gmail.com>
Date:   Wed Jan 7 20:34:10 2026 +0700
feat: update toggle on Sidebar
```

## What I skipped

### I skip the overall animation and not include any of them because I dont think it was necessary with the time I have

## What I'd improve

### I would improve more on the performance by implementing "Virtualization" on the data list and implement more on the functionality such as Search function
