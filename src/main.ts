import { createApp } from 'vue'
import App from './App.vue'
import { store, key } from './store'
import router from './router'
import {
  ElButton,
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElMenu,
  ElMenuItem,
  ElRow,
  ElCol,
  ElCard,
  ElTag,
  ElIcon,
  ElCollapseTransition,
  ElEmpty,
} from 'element-plus'

const app = createApp(App)

app.component(ElButton.name, ElButton)
app.component(ElDialog.name, ElDialog)
app.component(ElForm.name, ElForm)
app.component(ElFormItem.name, ElFormItem)
app.component(ElInput.name, ElInput)
app.component(ElMenu.name, ElMenu)
app.component(ElMenuItem.name, ElMenuItem)
app.component(ElRow.name, ElRow)
app.component(ElCol.name, ElCol)
app.component(ElCard.name, ElCard)
app.component(ElTag.name, ElTag)
app.component(ElIcon.name, ElIcon)
app.component(ElCollapseTransition.name, ElCollapseTransition)
app.component(ElEmpty.name, ElEmpty)

app.use(store, key)
app.use(router)
app.mount('#app')
